document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. DOWNLOAD RENTAL RECEIPT
    // =====================================

    const downloadButton = document.getElementById("download-receipt");

    if (downloadButton) {
        downloadButton.addEventListener("click", function () {

            const orderDetails = `
                RENTOPEDIA - RENTAL RECEIPT
                =============================

                Booking ID: ${document.getElementById("booking-id")?.textContent || "N/A"}

                Product: ${document.getElementById("product-name")?.textContent || "N/A"}

                Order Date: ${document.getElementById("order-date")?.textContent || "N/A"}

                Pickup Date: ${document.getElementById("pickup-date")?.textContent || "N/A"}

                Return Date: ${document.getElementById("return-date")?.textContent || "N/A"}

                Rental Amount: ${document.getElementById("rental-amount")?.textContent || "N/A"}

                Total Amount: ${document.getElementById("total-amount")?.textContent || "N/A"}

                Payment Status: ${document.getElementById("payment-status")?.textContent || "N/A"}

                Thank you for choosing Rentopedia!
                Rent Smart. Live Better.
            `;

            const blob = new Blob([orderDetails], {
                type: "text/plain"
            });

            const link = document.createElement("a");

            link.href = URL.createObjectURL(blob);
            link.download = "Rentopedia_Receipt.txt";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(link.href);

            alert("Your receipt has been downloaded!");

        });
    }


    // =====================================
    // 2. CONTACT RENTAL PROVIDER
    // =====================================

    const contactButton = document.getElementById("contact-provider");

    if (contactButton) {
        contactButton.addEventListener("click", function () {

            const bookingID =
                document.getElementById("booking-id")?.textContent || "N/A";

            const productName =
                document.getElementById("product-name")?.textContent || "Rental Product";

            const subject = encodeURIComponent(
                "Rental Enquiry - " + bookingID
            );

            const body = encodeURIComponent(
                `Hello Rentopedia Support,

I need assistance regarding my rental booking.

Booking ID: ${bookingID}
Product: ${productName}

Please help me with my enquiry.

Thank you.`
            );

            window.location.href =
                `mailto:support@rentopedia.com?subject=${subject}&body=${body}`;

        });
    }


    // =====================================
    // 3. COPY BOOKING ID
    // =====================================

    const copyButton = document.getElementById("copy-booking");

    if (copyButton) {
        copyButton.addEventListener("click", async function () {

            const bookingID =
                document.getElementById("booking-id")?.textContent.trim();

            if (!bookingID) {
                alert("Booking ID not found!");
                return;
            }

            try {
                await navigator.clipboard.writeText(bookingID);

                copyButton.textContent = "Copied!";

                setTimeout(() => {
                    copyButton.textContent = "Copy ID";
                }, 2000);

            } catch (error) {
                alert("Unable to copy Booking ID.");
            }

        });
    }


    // =====================================
    // 4. RENTAL STATUS
    // =====================================

    const rentalStatus = document.getElementById("rental-status");

    if (rentalStatus) {

        const status = rentalStatus.textContent.trim().toLowerCase();

        rentalStatus.classList.remove(
            "completed",
            "ongoing",
            "cancelled",
            "pending"
        );

        if (status.includes("completed")) {
            rentalStatus.classList.add("completed");

        } else if (status.includes("ongoing")) {
            rentalStatus.classList.add("ongoing");

        } else if (status.includes("cancelled")) {
            rentalStatus.classList.add("cancelled");

        } else {
            rentalStatus.classList.add("pending");
        }
    }


    // =====================================
    // 5. CANCEL RENTAL
    // =====================================

    const cancelButton = document.getElementById("cancel-order");

    if (cancelButton) {

        cancelButton.addEventListener("click", function () {

            const confirmation = confirm(
                "Are you sure you want to cancel this rental?"
            );

            if (confirmation) {

                alert("Cancellation request submitted successfully!");

                const status =
                    document.getElementById("rental-status");

                if (status) {
                    status.textContent = "Cancelled";

                    status.className = "status cancelled";
                }

                cancelButton.disabled = true;
                cancelButton.textContent = "Cancellation Requested";
            }

        });

    }


    // =====================================
    // 6. PRINT ORDER DETAILS
    // =====================================

    const printButton = document.getElementById("print-order");

    if (printButton) {
        printButton.addEventListener("click", function () {
            window.print();
        });
    }


});