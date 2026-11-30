import { Router } from 'express';
import nodemailer from 'nodemailer';
import { getUpcomingEvents } from '../services/calendar.js';

const router = Router();


router.get('/', async (req, res) => {
    try {
        const events = await getUpcomingEvents();

        res.render('index', {
            title: 'Home',
            events
        });

    } catch (error) {
        console.error('Error al obtener eventos de Google Calendar:', error);

        res.render('index', {
            title: 'Home',
            events: []
        });
    }
});

router.get('/about', (req, res) => res.render('about', { title: 'About Me' }));

router.get('/contact', (req, res) => res.render('contact', { title: 'Contact Me' }));

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

router.post('/contact', async (req, res) => {
    const { nombre, telefono, mensaje, idioma } = req.body;

const en = idioma === 'en';

const messages = {
    required: en
        ? 'Please complete the required fields.'
        : 'Completá los campos obligatorios.',

    success: en
        ? 'Message sent successfully!'
        : '¡Mensaje enviado correctamente!',

    error: en
        ? 'Could not send your message. Please try again.'
        : 'No se pudo enviar el mensaje. Intentá nuevamente.'
};

    if (!nombre || !mensaje) {
        return res.status(400).json({
            message: 'Completá los campos obligatorios.'
        });
    }

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_TO,
            subject: `Nuevo mensaje desde tu web - ${nombre}`,
            text: `
Nombre: ${nombre}
Teléfono: ${telefono || 'No indicado'}

Mensaje:
${mensaje}
            `
        });

        res.json({ message: '¡Mensaje enviado correctamente!' });

    } catch (error) {
        console.error('Error al enviar el correo:', error);

        res.status(500).json({
            message: 'No se pudo enviar el mensaje. Intentá nuevamente.'
        });
    }
});



export default router;