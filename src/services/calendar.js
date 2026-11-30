
import { google } from 'googleapis';

const auth = new google.auth.GoogleAuth({
    keyFile: './google-credentials.json',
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

    console.log('Eventos recibidos:', response.data.items);

    return response.data.items || [];

    return response.data.items || [];
}
