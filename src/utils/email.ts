// Importamos las librerias
import nodemailer from 'nodemailer';

// Creamos el transportador con las credenciales
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// Función que envía el email de recuperación de contraseña
export const sendResetPasswordEmail = async (email: string, token: string) => {
    // Link que se enviara 
    const resetLink = `${process.env.FRONTEND_URL}/reset-password`;

    // Configuramos y enviamos el email con el link de reset
    await transporter.sendMail({
        from: '"Brew Koffee" <no-reply@brewkoffee.com>',
        to: email,
        subject: 'Reset your password — Brew Koffee',
        html:
            `
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
                <title>Reset Password</title>
            </head>
            <body style="margin:0;padding:0;background-color:#f4f4f4;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4;padding:40px 0;">
                    <tr>
                        <td align="center">

                            <table width="580" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">

                                <tr>
                                    <td align="center" style="background-color:#1a1a1a;padding:32px 40px;">
                                        <h1 style="margin:0;color:#ffffff;font-size:26px;font-weight:700;letter-spacing:1px;">
                                            Brew Koffee
                                        </h1>
                                        <p style="margin:6px 0 0;color:#aaaaaa;font-size:13px;letter-spacing:2px;text-transform:uppercase;">
                                            Ordering System
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:40px 40px 20px;">
                                        <h2 style="margin:0 0 12px;color:#1a1a1a;font-size:22px;font-weight:600;">
                                            Reset Password
                                        </h2>
                                        <p style="margin:0 0 20px;color:#555555;font-size:15px;line-height:1.7;">
                                            Hello, we received a request to reset the password for your Brew Koffee account. Please enter the token into the form fields to reset your password.
                                        </p>

                                        <h2 style="letter-spacing: 8px; font-size: 36px; text-align: center;">
                                            ${token}
                                        </h2>

                                        <table cellpadding="0" cellspacing="0" style="margin:28px auto;">
                                            <tr>
                                                <td align="center" style="background-color:#1a1a1a;border-radius:8px;">
                                                    <a href="${resetLink}"
                                                        style="display:inline-block;padding:14px 36px;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;letter-spacing:0.5px;">
                                                        Reset your password here
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>
                                        <p style="margin:0 0 16px;color:#555555;font-size:14px;line-height:1.7;">
                                            This token is valid for 15 minutes. If you did not request this change, you can safely ignore this email; your password will remain unchanged.
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:0 40px;">
                                        <hr style="border:none;border-top:1px solid #eeeeee;margin:0;" />
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:24px 40px;text-align:center;">
                                        <p style="margin:0;color:#aaaaaa;font-size:12px;line-height:1.6;">
                                            This is an automated message, please do not reply to this email.
                                        </p>
                                        <p style="margin:6px 0 0;color:#aaaaaa;font-size:12px;">
                                            © ${new Date().getFullYear()} Brew Koffee — All rights reserved.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                            </td>
                    </tr>
                </table>
            </body>
        </html>
        `,
    });
}