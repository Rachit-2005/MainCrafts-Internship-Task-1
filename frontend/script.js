
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Collect values from the form
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Prepare data for Spring Boot
    const contactData = {
        name: name,
        email: email,
        message: message
    };

    try {
        // Send data to the backend
        const response = await fetch("http://localhost:8080/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        const result = await response.text();

        if (response.ok) {
            alert(result);
            contactForm.reset();
        } else {
            alert("Something went wrong. Please try again.");
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to connect to the server.");
    }
});
