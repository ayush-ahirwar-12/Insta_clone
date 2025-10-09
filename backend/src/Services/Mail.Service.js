import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"ayushahirwar04@gmail.com",
        pass:"jrjpawudwkbkvlul"
    }
})

export const sendMail = async(to,subject,htmlContent)=>{
    let info = {
        from:"ayushahirwar04@gmail.com",
        to,
        subject,
        html:htmlContent
    };
    return await transporter.sendMail(info);
}