import {
  faEnvelope,
  faLocationDot,
  faMessage,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeader from "../General/SectionHeader";
import ContactDetails from "../General/ContactDetails";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Contact() {
  {
    /* Regex */
  }
  const nameRegex = /^[A-Za-z\s]{2,30}$/;

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .required("First name is required")
      .matches(
        nameRegex,
        "First name can only contain letters and must be 2-30 characters long."
      ),
    lastName: Yup.string()
      .required("Last name is required")
      .matches(
        nameRegex,
        "Last name can only contain letters and must be 2-30 characters long."
      ),
    email: Yup.string()
      .required("Email is required")
      .email("Invalid email format", "Please enter a valid email address."),
    projectType: Yup.string().required("Project type is required"),
    message: Yup.string()
      .required("Message is required")
      .min(10, "Message must be at least 10 characters long."),
  });

  function handleSubmitting(values) {
    const toastId = toast.loading("Sending message...");
    emailjs
      .send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          projectType: values.projectType,
          message: values.message,
          time: new Date().toLocaleString(),
        },
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.dismiss(toastId);
        toast.success("Message sent successfully!");
      })
      .catch(() => {
        toast.dismiss(toastId);
        toast.error("Failed to send message. Please try again later.");
      });
  }

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      projectType: "",
      message: "",
    },
    validationSchema,
    onSubmit: handleSubmitting,
  });
  const contactDetails = [
    {
      icon: faEnvelope,
      contactType: "Email",
      contactValue: "Marwaneltaieby.work@gmail.com",
      contactLink: "mailto:Marwaneltaieby.work@gmail.com",
    },
    {
      icon: faLinkedin,
      contactType: "LinkedIn",
      contactValue: "linkedin.com/in/marwan-el-tieby",
      contactLink: "https://www.linkedin.com/in/marwan-el-tieby/",
    },
    {
      icon: faGithub,
      contactType: "GitHub",
      contactValue: "github.com/MarwanEltaieby",
      contactLink: "https://github.com/MarwanEltaieby",
    },
    {
      icon: faPhone,
      contactType: "Phone",
      contactValue: "01012276482",
      contactLink: "https://wa.me/01012276482",
    },
    {
      icon: faLocationDot,
      contactType: "Location",
      contactValue: "Alexandria, Egypt",
      contactLink: "",
    },
  ];
  return (
    <>
      <section data-aos="fade-up" id="contact" className="py-24 text-center">
        <div className="container">
          {/* Section Header */}
          <div className="mb-8 md:mb-16">
            <SectionHeader icon={faMessage} title="Get In Touch" />
            <h2 className="font-black text-4xl md:text-5xl gradient-text mb-6">
              Contact Me
            </h2>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 overflow-hidden">
            {/* Left Column */}
            <div data-aos="fade-right" className="md:text-start order-2 md:order-1">
              <p className="hidden md:block text-base md:text-lg text-gray-400 mb-8 leading-relaxed">
                I’m always open to collaborating on interactive projects, VR
                experiences, and real-time systems. Whether it’s a prototype, a
                technical challenge, or an experimental idea, feel free to reach
                out and let’s explore what we can build together.
              </p>
              {/* Contact Details */}
              <div className="space-y-3 md:space-y-4">
                {contactDetails.map((detail, index) => (
                  <ContactDetails
                    key={index}
                    icon={detail.icon}
                    contactType={detail.contactType}
                    contactValue={detail.contactValue}
                    contactLink={detail.contactLink}
                  />
                ))}
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div data-aos="fade-left" className="order-1 md:order-2">
              <div className="card-hover form-gradient-bg p-8 rounded-2xl border border-violet-primary">
                <form
                  className="text-start space-y-6 text-sm md:text-lg"
                  onSubmit={formik.handleSubmit}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="first-name"
                        className="block text-[#A78BFA] font-semibold mb-2"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="first-name"
                        name="firstName"
                        className="w-full bg-dark-blue rounded-lg px-4 py-3 border border-violet-primary focus:outline-none focus:border-violet-500 text-white"
                        placeholder="Mohamed"
                        value={formik.values.firstName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.firstName && formik.errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">
                          {formik.errors.firstName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="last-name"
                        className="block text-[#A78BFA] font-semibold mb-2"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="last-name"
                        name="lastName"
                        className="w-full bg-dark-blue rounded-lg px-4 py-3 border border-violet-primary focus:outline-none focus:border-violet-500 text-white"
                        placeholder="Ahmed"
                        value={formik.values.lastName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.lastName && formik.errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">
                          {formik.errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[#A78BFA] font-semibold mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full bg-dark-blue rounded-lg px-4 py-3 border border-violet-primary focus:outline-none focus:border-violet-500 text-white"
                      placeholder="mohamed@example.com"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.email && formik.errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {formik.errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-[#A78BFA] font-semibold mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      className="w-full bg-dark-blue rounded-lg px-4 py-3 border border-violet-primary focus:outline-none focus:border-violet-500 text-white"
                      name="projectType"
                      value={formik.values.projectType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    >
                      <option>Select project type</option>
                      <option>Game Development</option>
                      <option>VR / AR Experience</option>
                      <option>Interactive Application</option>
                      <option>Prototype / Proof of Concept</option>
                      <option>Technical Assistance</option>
                      <option>Other</option>
                    </select>
                    {formik.touched.projectType &&
                      formik.errors.projectType && (
                        <p className="text-red-500 text-sm mt-1">
                          {formik.errors.projectType}
                        </p>
                      )}
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[#A78BFA] font-semibold mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full bg-dark-blue rounded-lg px-4 py-3 border border-violet-primary focus:outline-none focus:border-violet-500 text-white"
                      placeholder="Tell me about your project..."
                      name="message"
                      value={formik.values.message}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    ></textarea>
                    {formik.touched.message && formik.errors.message && (
                      <p className="text-red-500 text-sm mt-1">
                        {formik.errors.message}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn bg-gradient-violet hover:bg-violet-primary transition-colors duration-300 w-full cursor-pointer hover:shadow-lg hover:shadow-purple-300/30"
                  >
                    Send Message <FontAwesomeIcon icon={faPaperPlane}/>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Note */}
        <div className="pt-12 border-t border-violet-primary mt-16 md:mt-32">
          <p className="text-center text-sm md:text-lg text-gray-400 ">
            © 2026 Heba Assy. All rights reserved.
          </p>
        </div>
      </section>
    </>
  );
}
