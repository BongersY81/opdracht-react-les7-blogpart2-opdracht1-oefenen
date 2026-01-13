import './App.css'
import axios from 'axios'


function App() {


    async function Blogposts() {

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
        } finally {
            console.log()

        }
    }

    async function Blogpost() {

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

        } finally {
            console.log()

        }
    }

    async function NewBlogpost() {

        try {
            const result = await axios.post("https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts",
                {
                    "title": "Wat gebruiker heeft ingevuld",
                    "subtitle": "Wat gebruiker heeft ingevuld",
                    "content": "Wat gebruiker heeft ingevuld, in dit geval minder dan 100 woorden",
                    "created": "2023-09-21T09:30:00Z",
                    "author": "voornaam achternaam",
                    "readTime": 1,
                    "comments": 0,
                    "shares": 0,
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
            console.error("sorry er gaat iet mis");

        } finally {
            console.log("blogpost succesvol geupload")

        }
    }

    async function DeleteBlogpost() {

        try {
            const result = await axios.delete("https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/16", {
                headers: {
                    'novi-education-project-id':'cef3eb7c-19dd-4b51-b681-43e26cc8a99d',
                }
            });
            console.log(result.data);
        } catch (error) {
            console.error("Sorry er gaat iets mis");

        } finally {
            console.log("blogpost succesvol verwijderd")


        }
    }

    async function ChangeSubtitleBlogpost() {

        try {
            const result = await axios.put("https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/1",
                {
                    "id": "1",
                    "title": "De smaken van Italië",
                    "subtitle": "Een culinaire reis door Bella Italia",
                    "content": "Italië, het land van heerlijke pasta, pizza en gelato, is een culinair paradijs dat elke fijnproever moet ervaren. In deze blog nemen we je mee op een smakelijke reis door Bella Italia. Ontdek de geheimen achter de perfecte risotto, leer hoe je zelfgemaakte pasta maakt en proef de verrukkelijke regionale gerechten van Noord tot Zuid. Bereid je voor om je smaakpapillen te verwennen in de keuken van de laarsvormige natie.",
                    "created": "2023-09-21T09:30:00Z",
                    "author": "Anna de Kok",
                    "readTime": 5,
                    "comments": 12,
                    "shares": 8
                },

                {
                    headers: {
                        Accept: '*/*',
                        'novi-education-project-id': 'cef3eb7c-19dd-4b51-b681-43e26cc8a99d',
                        'Content-Type': 'application/json',
                    }

                });
            console.log(result.data)
        } catch (error) {
            console.error("sorry er gaat iet mis");

        } finally {
            console.log("blogpost succesvol aangepast")

        }
    }


    return (
        <>

            <button type="button" onClick={Blogposts}>Haal blogposts op</button>

            <button type="button" onClick={Blogpost}>Haal 1 blogpost ID op</button>

            <button type="button" onClick={NewBlogpost}>Nieuwe blogpost</button>

            <button type="button" onClick={DeleteBlogpost}>Delete blogpost</button>

            <button type="button" onClick={ChangeSubtitleBlogpost}>Gewijzigde blogpost</button>

            </>
            );
            }

export default App
