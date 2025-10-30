
// import { useState } from "react";

// function ContactSection() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form submitted:", formData);
//     alert("Thanks for reaching out! We'll get back to you soon");
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <section className="py-5" style={{backgroundColor: "#d4edda", minHeight: "100vh" }}>
//       <div className="container">
//         <div className="text-center mb-4">
//           <h1 className="fw-bold text-primary">Contact Us</h1>
//           <p className="text-muted">We’d love to hear from you. Fill out the form below!</p>
//         </div>

//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-white">
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label fw-semibold">Your Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   id="name"
//                   className="form-control"
//                   placeholder="Enter your name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   className="form-control"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label fw-semibold">Your Message</label>
//                 <textarea
//                   name="message"
//                   id="message"
//                   className="form-control"
//                   rows="5"
//                   placeholder="Type your message here..."
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 ></textarea>
//               </div>

//               <button type="submit" className="btn btn-primary w-100 fw-semibold">
//                 Send Message
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ContactSection;








// import { useState } from "react";

// function ContactSection() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const scriptURL =
//     "https://script.google.com/macros/s/AKfycbz7rNsMTwP5To-wB3o3TnvblefH-eeouy-gtHHofDvgmWgYtQd2GmteI9AcJWKNf5Vn/exec";

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       const response = await fetch(scriptURL, {
//         method: "POST",
//         body: JSON.stringify(formData),
//       });

//       if (response.ok) {
//         alert("✅ Message sent successfully! We'll get back to you soon.");
//         setFormData({ name: "", email: "", message: "" });
//       } else {
//         alert("❌ Something went wrong. Try again later.");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       alert("⚠️ Failed to send message. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section
//       className="py-5"
//       style={{ backgroundColor: "#d4edda", minHeight: "100vh" }}
//     >
//       <div className="container">
//         <div className="text-center mb-4">
//           <h1 className="fw-bold text-primary">Contact Us</h1>
//           <p className="text-muted">
//             We’d love to hear from you. Fill out the form below!
//           </p>
//         </div>

//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             <form
//               onSubmit={handleSubmit}
//               className="p-4 shadow rounded bg-white"
//             >
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label fw-semibold">
//                   Your Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   id="name"
//                   className="form-control"
//                   placeholder="Enter your name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label fw-semibold">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   className="form-control"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label fw-semibold">
//                   Your Message
//                 </label>
//                 <textarea
//                   name="message"
//                   id="message"
//                   className="form-control"
//                   rows="5"
//                   placeholder="Type your message here..."
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 ></textarea>
//               </div>

//               <button
//                 type="submit"
//                 className="btn btn-primary w-100 fw-semibold"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? "Sending..." : "Send Message"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ContactSection;
















// import { useState } from "react";

// function ContactSection() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const scriptURL =
//     "https://script.google.com/macros/s/AKfycbxzAZob2FmK-uuKYCQNInhgsVsRERzw0k3KxxZP2TpIt0RmiqEafTDWQW8ygIkxVAyk/exec";

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       fetch("https://script.google.com/macros/s/AKfycbxsZlGC4ojtXAkpCkdUSkmbYWwNfBZi4Q1GQk2tvvnmcjpmC0YLCNski57cacDiAZIr/exec", {
//         method: "POST",
//         mode: "no-cors", 
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name,
//           email,
//           message
//         })
//       })
//         .then(() => alert("Form submitted successfully!"))
//         .catch((err) => console.error("Error:", err));



//       if (response.ok) {
//         alert("✅ Message sent successfully! We'll get back to you soon.");
//         setFormData({ name: "", email: "", message: "" });
//       } else {
//         alert("❌ Something went wrong. Try again later.");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       alert("⚠️ Failed to send message. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section
//       className="py-5"
//       style={{ backgroundColor: "#d4edda", minHeight: "100vh" }}
//     >
//       <div className="container">
//         <div className="text-center mb-4">
//           <h1 className="fw-bold text-primary">Contact Us</h1>
//           <p className="text-muted">
//             We’d love to hear from you. Fill out the form below!
//           </p>
//         </div>

//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             <form
//               onSubmit={handleSubmit}
//               className="p-4 shadow rounded bg-white"
//             >
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label fw-semibold">
//                   Your Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   id="name"
//                   className="form-control"
//                   placeholder="Enter your name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label fw-semibold">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   className="form-control"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label fw-semibold">
//                   Your Message
//                 </label>
//                 <textarea
//                   name="message"
//                   id="message"
//                   className="form-control"
//                   rows="5"
//                   placeholder="Type your message here..."
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 ></textarea>
//               </div>

//               <button
//                 type="submit"
//                 className="btn btn-primary w-100 fw-semibold"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? "Sending..." : "Send Message"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ContactSection;








































// import { useState } from "react";

// function ContactSection() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // const scriptURL = "https://script.google.com/macros/s/AKfycbw9KXXUH0DL-37IOEcCKtdjy0l-gnj6ZaWK6ESJ1pMIcYonM3dna2sXzhXI9-kEmK8I/exec";

//   const scriptURL = "https://script.google.com/macros/s/AKfycbzzl3dNykUl9mWpmlrzo9-R5Vwu2XDYRP0iv4phrdU6KIuWr2l6A537NSs7G77G6jhC/exec";

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       const response = await fetch(scriptURL, {
//         method: "POST",
//         headers: { 
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//         body: JSON.stringify(formData),
//       });

//       if (response.ok) {
//         const result = await response.text();
//         console.log("Success:", result);
//         alert("✅ Form submitted successfully!");
//         setFormData({ name: "", email: "", message: "" });
//       } else {
//         throw new Error('Network response was not ok');
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       alert("⚠️ Failed to send message. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section className="py-5" style={{ backgroundColor: "#d4edda", minHeight: "100vh" }}>
//       <div className="container">
//         <div className="text-center mb-4">
//           <h1 className="fw-bold text-primary">Contact Us</h1>
//           <p className="text-muted">We'd love to hear from you. Fill out the form below!</p>
//         </div>

//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-white">
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label fw-semibold">Your Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   id="name"
//                   className="form-control"
//                   placeholder="Enter your name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   className="form-control"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label fw-semibold">Your Message</label>
//                 <textarea
//                   name="message"
//                   id="message"
//                   className="form-control"
//                   rows="5"
//                   placeholder="Type your message here..."
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 ></textarea>
//               </div>

//               <button
//                 type="submit"
//                 className="btn btn-primary w-100 fw-semibold"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? "Sending..." : "Send Message"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ContactSection;





import { useState } from "react";

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const scriptURL = "https://script.google.com/macros/s/AKfycbz4_WHq3fI5p04-dtSxZbOTzt75nkZO6zhwJyaAZlp-J-xqGAf8yUFnZiIte11--nbq1w/exec";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      console.log("Sending data:", formData);
      
      const response = await fetch(scriptURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log("Response status:", response.status);
      
      const result = await response.text();
      console.log("Raw response:", result);
      
      let parsedResult;
      try {
        parsedResult = JSON.parse(result);
      } catch (parseError) {
        console.error("Failed to parse JSON response:", parseError);
        throw new Error('Invalid response from server');
      }
      
      if (response.ok && parsedResult.success) {
        alert("✅ Form submitted successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error(parsedResult.error || parsedResult.message || 'Request failed');
      }
    } catch (error) {
      console.error("Error details:", error);
      alert(`⚠️ Failed to send message: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-5" style={{ backgroundColor: "#d4edda", minHeight: "100vh" }}>
      <div className="container">
        <div className="text-center mb-4">
          <h1 className="fw-bold text-primary">Contact Us</h1>
          <p className="text-muted">We'd love to hear from you. Fill out the form below!</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-white">
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">Your Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="form-control"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label fw-semibold">Your Message</label>
                <textarea
                  name="message"
                  id="message"
                  className="form-control"
                  rows="5"
                  placeholder="Type your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 fw-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;