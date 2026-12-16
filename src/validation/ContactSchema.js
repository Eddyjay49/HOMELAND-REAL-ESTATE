import * as yup from "yup";

const ContactSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .min(5, "Name must contain at least 5 characters")
    .required("Full name is required"),

  email: yup
    .string()
    .trim()
    .required("Email address is required")
    .email("Enter a valid email address"),

  subject: yup.string().trim().required("Please enter a subject"),

  message: yup.string().trim().required("Please enter a message"),
});

export default ContactSchema;
