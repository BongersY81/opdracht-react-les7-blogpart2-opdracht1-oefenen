import './App.css'
import axios from 'axios'
import {useState} from "react";

function App() {
    const [loading, toggleLoading] = useState(false)
    const [error, toggleError] = useState(false)


    async function fetchBlogposts() {
        toggleLoading(true);
        try {
            const result = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts', {
                headers: {
                    Accept: '*/*',
                    'novi-education-project-id': 'cef3eb7c-19dd-4b51-b681-43e26cc8a99d',
                }
            });
            console.log(result.data);
        } catch (error) {
            console.error(error);
            toggleError(true);
        } finally {
            toggleLoading(false);
        }
    }

    async function fetchBlogpost() {
        toggleLoading(true)
        try {
            const result = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/6', {
                headers: {
                    Accept: '*/*',
                    'novi-education-project-id': 'cef3eb7c-19dd-4b51-b681-43e26cc8a99d',
                }
            });
            console.log(result.data);
        } catch (error) {
            console.error(error);
            toggleError(true)
        } finally {
            toggleLoading(false);
        }
    }

    async function fetchNewBlogpost() {
        toggleLoading(true)
        try {
            const result = await axios.post("https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts",
                {
                    "title": "string ",
                    "subtitle": "string",
                    "content": "string",
                    "created": 0,
                    "author": "string",
                    "readTime": 0,
                    "comments": 0,
                    "shares": 0
                },
                {
                    headers: {
                        Accept: '*/*',
                        'novi-education-project-id': 'cef3eb7c-19dd-4b51-b681-43e26cc8a99d',
                        'Content-Type': 'application/json',
                    }
                });
            console.log(result.data);
        } catch (error) {
            console.error(error);
            toggleError(true);
        } finally {
            toggleLoading(false);
        }
    }

    return (
        <>
            <div className="button-blogposts">
            <button type="button" onClick={fetchBlogposts} disabled={loading === true}>Haal blogposts op</button>
            {error && <p className="error-message">Er is iets misgegaan. Probeer het nog eens opnieuw.</p>}
            {loading && <p className="loading-countries">De nieuwe blogpost wordt opgehaald</p>}
            </div>

        <div className="button-blogpost">
            <button type="button" onClick={fetchBlogpost}disabled={loading === true}>Haal blogpost ID 6 op</button>
            {error && <p className="error-message">Er is iets misgegaan. Probeer het nog eens opnieuw.</p>}
            {loading && <p className="loading-countries">De nieuwe blogpost wordt opgehaald</p>}
    </div>

    <div className="button-new-blogpost">
            <button type="button" onClick={fetchNewBlogpost}disabled={loading === true}>Nieuwe blogpost</button>
            {error && <p className="error-message">Er is iets misgegaan. Probeer het nog eens opnieuw.</p>}
            {loading && <p className="loading-countries">De nieuwe blogpost wordt opgehaald</p>}
</div>
        </>
    );
}

export default App
