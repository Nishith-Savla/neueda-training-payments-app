import React, { useState, useEffect } from 'react';
import { fetchCountriesFromAPI } from '../../data/DataFunctions';
import './CountriesList.css';

const CountriesList = () => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [displayMode, setDisplayMode] = useState('list'); // 'list', 'table', or 'select'

    useEffect(() => {
        const loadCountries = async () => {
            try {
                setLoading(true);
                setError(null);
                const countriesData = await fetchCountriesFromAPI();
                setCountries(countriesData);
            } catch (err) {
                setError(err.message);
                console.error('Failed to load countries:', err);
            } finally {
                setLoading(false);
            }
        };

        loadCountries();
    }, []);

    const renderCountriesList = () => (
        <ul className="countries-list">
            {countries.map((country, index) => (
                <li key={index} className="country-item">
                    {country.toUpperCase()}
                </li>
            ))}
        </ul>
    );

    const renderCountriesTable = () => (
        <table className="countries-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Country</th>
                </tr>
            </thead>
            <tbody>
                {countries.map((country, index) => (
                    <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{country.toUpperCase()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    const renderCountriesSelect = () => (
        <div className="countries-select-container">
            <label htmlFor="countries-select">Select a Country:</label>
            <select id="countries-select" className="countries-select">
                <option value="">-- Choose a Country --</option>
                {countries.map((country, index) => (
                    <option key={index} value={country}>
                        {country.toUpperCase()}
                    </option>
                ))}
            </select>
        </div>
    );

    if (loading) {
        return <div className="loading">Loading countries...</div>;
    }

    if (error) {
        return (
            <div className="error">
                <h3>Error loading countries:</h3>
                <p>{error}</p>
                <button onClick={() => window.location.reload()}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="countries-container">
            <h2>Countries from Payment Data</h2>
            <p>Found {countries.length} unique countries</p>
            
            <div className="display-controls">
                <button 
                    className={displayMode === 'list' ? 'active' : ''}
                    onClick={() => setDisplayMode('list')}
                >
                    List View
                </button>
                <button 
                    className={displayMode === 'table' ? 'active' : ''}
                    onClick={() => setDisplayMode('table')}
                >
                    Table View
                </button>
                <button 
                    className={displayMode === 'select' ? 'active' : ''}
                    onClick={() => setDisplayMode('select')}
                >
                    Select Field
                </button>
            </div>

            <div className="countries-display">
                {displayMode === 'list' && renderCountriesList()}
                {displayMode === 'table' && renderCountriesTable()}
                {displayMode === 'select' && renderCountriesSelect()}
            </div>
        </div>
    );
};

export default CountriesList;
