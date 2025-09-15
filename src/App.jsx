import "./App.css"
import { useState } from "react"

import Header from "./Components/Header"
import Footer from "./Components/Footer"

export default function () {

	const [ lang, setLang ] = useState( "en" )

	return <>
		<Header lang={ lang } />
		<main>
			<button onClick={ () => setLang( "en" ) }>English</button>
			<button onClick={ () => setLang( "uz" ) }>O'zbekcha</button>
		</main>
		<Footer lang={ lang } />
	</>
}
