import { useReducer } from "react";

// Initial state for the reducer
const initialState = {
    countryCode: '',
    countryName: '',
    countryCurrency: '',
    countries: []
};

// Reducer function
const countryReducer = (state, action) => {
    switch (action.type) {
        case 'UPDATE_COUNTRY_CODE':
            return { ...state, countryCode: action.payload };
        case 'UPDATE_COUNTRY_NAME':
            return { ...state, countryName: action.payload };
        case 'UPDATE_COUNTRY_CURRENCY':
            return { ...state, countryCurrency: action.payload };
        case 'ADD_COUNTRY':
            const newCountry = {
                id: Date.now(), // Simple ID generation
                code: state.countryCode,
                name: state.countryName,
                currency: state.countryCurrency
            };
            return {
                ...state,
                countries: [...state.countries, newCountry],
                countryCode: '', // Clear form
                countryName: '',
                countryCurrency: ''
            };
        default:
            return state;
    }
};

const CountryForm = () => {
    const [state, dispatch] = useReducer(countryReducer, initialState);

    const changeCountryCode = (e) => {
        dispatch({ type: 'UPDATE_COUNTRY_CODE', payload: e.target.value });
    };

    const changeCountryName = (e) => {
        dispatch({ type: 'UPDATE_COUNTRY_NAME', payload: e.target.value });
    };

    const changeCountryCurrency = (e) => {
        dispatch({ type: 'UPDATE_COUNTRY_CURRENCY', payload: e.target.value });
    };

    const addCountry = () => {
        // Only add if all fields are filled
        if (state.countryCode && state.countryName && state.countryCurrency) {
            dispatch({ type: 'ADD_COUNTRY' });
        }
    };
    return (
        <section>
            {/* notice we do not need a form tag */}
                <input id="newCountryCode" placeholder="Country Code"
                    value={state.countryCode} onChange={changeCountryCode} /><br />
                <input id="newCountryName" placeholder="Country Name"
                    value={state.countryName} onChange={changeCountryName} /><br/>
                <input id='newCountryCurrency' placeholder="Currency"
                    value={state.countryCurrency} onChange={changeCountryCurrency} />
                <button onClick={addCountry}>Add Country</button>
            <hr />
            <p>Code: {state.countryCode} Name: {state.countryName} Currency: {state.countryCurrency}</p>
            <hr />
            
            {/* Display the list of countries */}
            <h3>Countries List:</h3>
            {state.countries.length === 0 ? (
                <p>No countries added yet.</p>
            ) : (
                <ul>
                    {state.countries.map(country => (
                        <li key={country.id}>
                            <strong>{country.code}</strong> - {country.name} ({country.currency})
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default CountryForm