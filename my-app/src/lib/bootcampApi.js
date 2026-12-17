// Fetch bootcamp data from Ace-The-Academia/Bootcamp-Organiser repository
const GITHUB_OWNER = "Ace-The-Academia";
const GITHUB_REPO = "Bootcamp-Organiser";
const GITHUB_BRANCH = "main";
const GITHUB_API_BASE = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`;

// Cache for bootcamp data
let cachedBootcamps = null;
let cacheTime = null;
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

export async function fetchBootcamps() {
  // Return cached data if still valid
  if (cachedBootcamps && cacheTime && Date.now() - cacheTime < CACHE_DURATION) {
    return cachedBootcamps;
  }

  try {
    // Try to fetch bootcamps.json from repository root
    const response = await fetch(
      `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${GITHUB_BRANCH}/bootcamps.json`,
      { headers: { Accept: "application/vnd.github.v3.raw" } }
    );

    if (response.ok) {
      const data = await response.json();
      cachedBootcamps = data;
      cacheTime = Date.now();
      return data;
    }

    // If bootcamps.json doesn't exist, try to fetch from /bootcamps directory
    return await fetchBootcampsFromDirectory();
  } catch (error) {
    console.error("Error fetching bootcamps from GitHub:", error);
    throw new Error("Failed to load bootcamp data");
  }
}

// Alternative: Fetch bootcamps from /bootcamps folder (each bootcamp as separate JSON)
export async function fetchBootcampsFromDirectory() {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/contents/bootcamps`,
      { headers: { Accept: "application/vnd.github.v3+json" } }
    );

    if (!response.ok) {
      throw new Error("Could not access bootcamps directory");
    }

    const files = await response.json();
    const bootcamps = [];

    // Fetch each .json file in the directory
    for (const file of files.filter((f) => f.name.endsWith(".json"))) {
      try {
        const bootcampResponse = await fetch(file.download_url);
        if (bootcampResponse.ok) {
          const bootcamp = await bootcampResponse.json();
          bootcamps.push(bootcamp);
        }
      } catch (error) {
        console.error(`Failed to fetch ${file.name}:`, error);
      }
    }

    cachedBootcamps = bootcamps;
    cacheTime = Date.now();
    return bootcamps;
  } catch (error) {
    console.error("Error fetching bootcamps directory:", error);
    throw error;
  }
}

// Fetch a single bootcamp by ID
export async function fetchBootcamp(bootcampId) {
  const bootcamps = await fetchBootcamps();
  return bootcamps.find((b) => b.id === bootcampId || b.slug === bootcampId);
}

// Get bootcamp by slug
export async function fetchBootcampBySlug(slug) {
  const bootcamps = await fetchBootcamps();
  return bootcamps.find((b) => b.slug === slug);
}

// Clear cache (useful for development or manual refresh)
export function clearBootcampCache() {
  cachedBootcamps = null;
  cacheTime = null;
}
