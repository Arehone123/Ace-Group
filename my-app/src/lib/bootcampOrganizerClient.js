// Client for Bootcamp Organiser API
// API documentation: GET /api/v1 returns full route table

const BASE_URL = import.meta.env.VITE_BOOTCAMP_API_URL || "https://bootcamps.acetheacademia.org";

// Cache bootcamps for 1 hour
let cachedBootcamps = null;
let cacheTime = null;
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

/**
 * Fetch all bootcamps from the Bootcamp Organiser
 * Public endpoint - no authentication required
 */
export async function fetchBootcamps(filters = {}) {
  // Return cached data if still valid
  if (cachedBootcamps && cacheTime && Date.now() - cacheTime < CACHE_DURATION) {
    return cachedBootcamps;
  }

  try {
    const params = new URLSearchParams();

    // Add optional filters
    if (filters.query) params.append("q", filters.query);
    if (filters.topic) params.append("topic", filters.topic);
    if (filters.level) params.append("level", filters.level);
    if (filters.mode) params.append("mode", filters.mode);
    if (filters.upcoming !== false) params.append("upcoming", "1");

    const url = `${BASE_URL}/api/v1/discover?${params.toString()}`;
    const response = await fetch(url, {
      headers: { "Accept": "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch bootcamps: ${response.status}`);
    }

    const data = await response.json();
    // The platform returns { items, total, limit, offset }; older docs said
    // { bootcamps }. Accept either.
    cachedBootcamps = Array.isArray(data.items) ? data.items : Array.isArray(data.bootcamps) ? data.bootcamps : [];
    cacheTime = Date.now();
    return cachedBootcamps;
  } catch (error) {
    console.error("Error fetching bootcamps:", error);
    throw error;
  }
}

/**
 * Fetch a single bootcamp by slug
 */
export async function fetchBootcamp(slug) {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/discover/${slug}`, {
      headers: { "Accept": "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch bootcamp: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching bootcamp ${slug}:`, error);
    throw error;
  }
}

/**
 * Register a participant for a bootcamp
 * Public endpoint - no authentication required
 *
 * @param {string} slug - Bootcamp slug
 * @param {object} registrationData - {firstName, lastName, email, phone}
 * @returns {Promise} Registration response
 */
export async function registerForBootcamp(slug, registrationData) {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/discover/${slug}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        firstName: registrationData.firstName,
        lastName: registrationData.lastName,
        email: registrationData.email,
        phone: registrationData.phone,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Registration failed");
    }

    return data;
  } catch (error) {
    console.error("Error registering for bootcamp:", error);
    throw error;
  }
}

/**
 * Check API health
 */
export async function checkApiHealth() {
  try {
    const response = await fetch(`${BASE_URL}/health`);
    return response.ok;
  } catch (error) {
    console.error("API health check failed:", error);
    return false;
  }
}

/**
 * Clear bootcamp cache (useful for development or manual refresh)
 */
export function clearBootcampCache() {
  cachedBootcamps = null;
  cacheTime = null;
}

/**
 * Get API base URL
 */
export function getApiBaseUrl() {
  return BASE_URL;
}
