export const getAllPayments = () => {
    return [
        {id: 101, amount: 160, country: "USA", currency: "USD", date: "2017-01-31", order_id:"21216652", tax_code: 0, tax_rate: 0, type: "SALE"},
        {id: 102, amount: 200, country: "FRA", currency: "EUR", date: "2017-02-01", order_id:"21216653", tax_code: 7, tax_rate: 0.21, type: "SALE"},
        {id: 103, amount: -100, country: "SWE", currency: "EUR", date: "2017-02-01", order_id:"21216654", tax_code: 19, tax_rate: 0.25, type: "Refund"},
        {id: 104, amount: 60, country: "USA", currency: "USD", date: "2017-02-02", order_id:"21216655", tax_code: 0, tax_rate: 0, type: "SALE"},
        {id: 105, amount: 130, country: "USA", currency: "USD", date: "2017-01-31", order_id:"21216656", tax_code: 0, tax_rate: 0, type: "SALE"},
        {id: 106, amount: 230, country: "FRA", currency: "EUR", date: "2017-02-01", order_id:"21216657", tax_code: 7, tax_rate: 0.21, type: "SALE"},
        {id: 107, amount: -30, country: "SWE", currency: "EUR", date: "2017-02-01", order_id:"21216658", tax_code: 19, tax_rate: 0.25, type: "Refund"},
        {id: 108, amount: 90, country: "USA", currency: "USD", date: "2017-02-02", order_id:"21216659", tax_code: 0, tax_rate: 0, type: "SALE"},
        {id: 109, amount: 210, country: "USA", currency: "USD", date: "2017-01-31", order_id:"21216660", tax_code: 0, tax_rate: 0, type: "SALE"},
        {id: 110, amount: 110, country: "FRA", currency: "EUR", date: "2017-02-01", order_id:"21216661", tax_code: 7, tax_rate: 0.21, type: "SALE"},
        {id: 111, amount: -150, country: "SWE", currency: "EUR", date: "2017-02-01", order_id:"21216662", tax_code: 19, tax_rate: 0.25, type: "Refund"},
        {id: 112, amount: 600, country: "USA", currency: "USD", date: "2017-02-02", order_id:"21216663", tax_code: 0, tax_rate: 0, type: "SALE"}
    ]
}

// Fetch payments from API and extract unique countries
export const fetchCountriesFromAPI = async () => {
    try {
        const response = await fetch('https://payments.neueda.com/api/payment', {
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const payments = await response.json();
        
        // Extract unique countries from the payments data
        const countries = [...new Set(payments.map(payment => payment.country))];
        
        return countries.sort(); // Sort alphabetically
    } catch (error) {
        console.error('Error fetching countries:', error);
        throw error;
    }
}
