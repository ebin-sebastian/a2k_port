"use server";

import { z } from "zod";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    project: z.string().min(1, "Please select an inquiry type"),
    message: z.string().min(10, "Message must be at least 10 characters"),
    // Honeypot field - should be empty
    _website: z.string().max(0, "Bot detected"),
});

export async function submitContactForm(prevState: any, formData: FormData) {
    // Artificial delay to simulate real-world processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const rawData = {
        name: formData.get("name"),
        email: formData.get("email"),
        project: formData.get("project"),
        message: formData.get("message"),
        _website: formData.get("display_none_email"), // The actual name of our honeypot field
    };

    try {
        const validatedData = contactSchema.parse(rawData);

        const { error } = await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: ["sendittoakshay@gmail.com"],
            replyTo: validatedData.email,
            subject: `New Inquiry: ${validatedData.project} from ${validatedData.name}`,
            html: `
                <!DOCTYPE html>
                <html>
                <body style="margin:0;padding:0;background-color:#050505;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#050505;padding:40px 20px;">
                        <tr>
                            <td align="center">
                                <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#0a0a0a;border:1px solid #27272a;padding:40px;">
                                    <tr>
                                        <td style="padding-bottom:28px;border-bottom:1px solid #18181b;">
                                            <div style="font-size:10px;letter-spacing:0.4em;text-transform:uppercase;color:#db520d;font-weight:700;margin-bottom:12px;">
                                                New Inquiry
                                            </div>
                                            <div style="font-size:28px;font-weight:800;letter-spacing:-0.03em;text-transform:uppercase;color:#ffffff;line-height:1.1;">
                                                ${validatedData.name}
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding:28px 0;border-bottom:1px solid #18181b;">
                                            <table width="100%" cellpadding="0" cellspacing="0">
                                                <tr>
                                                    <td style="padding-bottom:16px;">
                                                        <div style="font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:#db520d;font-weight:700;margin-bottom:4px;">Email</div>
                                                        <a href="mailto:${validatedData.email}" style="font-size:15px;color:#ffffff;text-decoration:underline;">${validatedData.email}</a>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div style="font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:#db520d;font-weight:700;margin-bottom:4px;">Project Type</div>
                                                        <div style="font-size:15px;color:#e4e4e7;text-transform:uppercase;letter-spacing:0.1em;">${validatedData.project.replace("_", " ")}</div>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding:28px 0;">
                                            <div style="font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:#db520d;font-weight:700;margin-bottom:12px;">Message</div>
                                            <div style="font-size:15px;line-height:1.7;color:#d4d4d8;white-space:pre-line;">${validatedData.message.replace(/\n/g, "<br/>")}</div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding-top:24px;border-top:1px solid #18181b;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#52525b;font-weight:700;">
                                            Nodeleap Studios &times; Aachath Akshay Menon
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

        if (error) {
            console.error("Resend error:", error);
            return {
                success: false,
                message: "Failed to send message. Please try again later.",
            };
        }

        return {
            success: true,
            message: "Thank you for reaching out. Your vision has been received.",
        };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                success: false,
                errors: error.flatten().fieldErrors,
            };
        }
        return {
            success: false,
            message: "An unexpected error occurred. Please try again later.",
        };
    }
}
