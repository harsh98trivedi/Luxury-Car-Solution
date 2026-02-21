document.addEventListener('DOMContentLoaded', () => {
    const serviceTypeSelect = document.getElementById('serviceType');
    const vehicleRadios = document.querySelectorAll('input[name="vehicle"]'); // Access by name, not id
    const summaryVehicle = document.getElementById('summaryVehicle');
    const summaryService = document.getElementById('summaryService');
    const summaryTotal = document.getElementById('summaryTotal');
    const bookingForm = document.getElementById('bookingForm');

    // Base prices
    const prices = {
        sedan: 150,
        suv: 200,
        van: 350
    };

    const serviceMultipliers = {
        transfer: 1,
        hourly: 1.5, // Hourly rate higher
        airport: 1.2
    };

    function updatePrice() {
        let selectedVehicle = 'sedan';
        vehicleRadios.forEach(radio => {
            if (radio.checked) {
                selectedVehicle = radio.value;
            }
        });

        const selectedService = serviceTypeSelect.value;
        const basePrice = prices[selectedVehicle] || 0;
        const multiplier = serviceMultipliers[selectedService] || 1;
        
        let finalPrice = basePrice * multiplier;

        // Format
        summaryTotal.textContent = '$' + finalPrice.toFixed(2);
        
        // Update text labels
        let vehicleName = "Luxury Sedan";
        if (selectedVehicle === 'suv') vehicleName = "Luxury SUV";
        if (selectedVehicle === 'van') vehicleName = "Sprinter Van";
        
        summaryVehicle.textContent = vehicleName;
        summaryService.textContent = selectedService.charAt(0).toUpperCase() + selectedService.slice(1);
    }

    // Event Listeners
    if (serviceTypeSelect) {
        serviceTypeSelect.addEventListener('change', updatePrice);
    }

    vehicleRadios.forEach(radio => {
        radio.addEventListener('change', updatePrice);
    });

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate processing
            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = "Processing...";
            btn.disabled = true;
            
            setTimeout(() => {
                alert("Booking request submitted! We will contact you shortly to confirm.");
                btn.textContent = originalText;
                btn.disabled = false;
                bookingForm.reset();
                updatePrice();
            }, 1500);
        });
    }

    // Initialize
    updatePrice();
});
