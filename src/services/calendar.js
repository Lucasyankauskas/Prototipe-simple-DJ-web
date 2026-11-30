import { google } from 'googleapis';
import { existsSync } from 'node:fs';

const credentialsPath = existsSync('/etc/secrets/google-credentials.json')
    ? '/etc/secrets/google-credentials.json'
    : './google-credentials.json';

const auth = new google.auth.GoogleAuth({
    keyFile: credentialsPath,
    scopes: [
        'https://www.googleapis.com/auth/calendar.readonly'
    ]
});

const calendar = google.calendar({
    version: 'v3',
    auth
});

export async function getUpcomingEvents() {
    const response = await calendar.events.list({
        calendarId: 'lucianomartzoficial@gmail.com',
        timeMin: new Date().toISOString(),
        maxResults: 5,
        singleEvents: true,
        orderBy: 'startTime'
    });

    return response.data.items || [];
}
