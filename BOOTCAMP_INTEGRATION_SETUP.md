# Bootcamp-Organiser Integration Setup

> **Status (19 December 2026, website redesign branch).** The website does not
> register anyone for bootcamps. Registration, listings and certificate
> verification happen on the bootcamp platform at
> https://bootcamps.acetheacademia.org. The website links there, and the home and
> `/events` pages list upcoming bootcamps from `GET /api/v1/discover` (read-only,
> via `src/lib/bootcampOrganizerClient.js` and `src/components/UpcomingBootcamps.jsx`).
> The in-site registration form (`src/components/BootcampRegistration.jsx`) and the
> GitHub JSON approach (`src/lib/bootcampApi.js`) described below are **not used**.
> They are kept for reference and can be deleted once you agree.

## Overview

Your Ace the Academia website is now fully integrated with the Bootcamp-Organiser system running at **https://bootcamps.acetheacademia.org/**

All bootcamp data syncs between the two systems, and participants can register directly on your website.

## Environment Configuration

### Production
```env
VITE_BOOTCAMP_API_URL=https://bootcamps.acetheacademia.org
```

### Development (Local)
```env
VITE_BOOTCAMP_API_URL=http://localhost:4010
```

## How It Works

### 1. Bootcamp Discovery Flow
```
1. Participant visits acetheacademia.org/events
2. Website fetches available bootcamps from:
   https://bootcamps.acetheacademia.org/api/v1/discover
3. Displays bootcamps in grid/list format
4. Participant selects a bootcamp
```

### 2. Registration Flow
```
1. Participant clicks "Register Now"
2. Opens registration form on website
3. Fills in: First Name, Last Name, Email, Phone
4. Submits form
5. Website posts to:
   https://bootcamps.acetheacademia.org/api/v1/discover/:slug/register
6. Bootcamp-Organiser stores registration
7. Success message shown to participant
8. Registration visible in Bootcamp-Organiser admin console
```

### 3. Data Sync
- **One-way from Bootcamp-Organiser**: Bootcamp details, schedule, curriculum
- **One-way to Bootcamp-Organiser**: Participant registrations
- **Caching**: Bootcamps cached for 1 hour to reduce API calls

## API Endpoints Used

### Public Endpoints (No Authentication Required)

**Discover Bootcamps**
```
GET https://bootcamps.acetheacademia.org/api/v1/discover
  ?q=search
  &topic=AI
  &level=beginner
  &mode=online
  &upcoming=1

Response: { bootcamps: [...] }
```

**Register for Bootcamp**
```
POST https://bootcamps.acetheacademia.org/api/v1/discover/:slug/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+27739298456"
}

Response: { registration: {...}, success: true }
```

## CORS Configuration

Ensure your Bootcamp-Organiser has CORS enabled for your website domain.

**In Bootcamp-Organiser .env:**
```env
CORS_ORIGINS=https://acetheacademia.org,https://www.acetheacademia.org
```

## Testing the Integration

### 1. Test Local Development
```bash
# Terminal 1: Start Bootcamp-Organiser
cd ~/Bootcamp-Organiser
npm start
# Runs on http://localhost:4010

# Terminal 2: Start website (uses .env.development)
cd ~/Ace-Group/my-app
npm run dev
# Website fetches from http://localhost:4010
```

### 2. Test Registration Flow
1. Visit http://localhost:5173/events (or your dev URL)
2. Click "Register Now"
3. Fill out form with test data
4. Check Bootcamp-Organiser admin console for registration

### 3. Production Testing
1. Visit https://acetheacademia.org/events
2. Verify bootcamps load from https://bootcamps.acetheacademia.org
3. Test registration
4. Verify in Bootcamp-Organiser admin: https://bootcamps.acetheacademia.org/admin

## Troubleshooting

### Bootcamps not loading?
1. Check browser console for errors
2. Verify `VITE_BOOTCAMP_API_URL` is correct
3. Ensure Bootcamp-Organiser is running and accessible
4. Check CORS configuration

### Registration failing?
1. Check form validation - all fields required
2. Verify API endpoint is accessible
3. Check Bootcamp-Organiser logs for errors
4. Ensure bootcamp slug is correct

### API calls timing out?
1. Check Bootcamp-Organiser is running
2. Verify network connectivity
3. Check firewall rules (port 4010 for local, HTTPS for production)
4. Increase request timeout in bootcampOrganizerClient.js if needed

## Deployment Checklist

- [ ] Set `VITE_BOOTCAMP_API_URL=https://bootcamps.acetheacademia.org` in production build
- [ ] Configure CORS on Bootcamp-Organiser for website domain
- [ ] Test registration flow in production
- [ ] Verify bootcamps load from production API
- [ ] Monitor for API errors in browser console
- [ ] Set up monitoring/alerts for API availability

## Future Enhancements

Consider adding:
- Real-time bootcamp availability updates
- Payment integration (when ready to monetize)
- Email confirmation for registrations
- Bootcamp schedule calendar view
- Participant dashboard/account page
- Certificate verification on website

## Support

For API documentation, visit:
```
https://bootcamps.acetheacademia.org/api/v1
```

This endpoint returns the complete API route table with all available methods and required roles.
