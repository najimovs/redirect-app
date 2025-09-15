import "./App.css"
import { useState } from "react"
import { LanguageContext } from "./Contexts/LanguageContext"

import Header from "./Components/Header"
import Footer from "./Components/Footer"

export default function () {

	const [ lang, setLang ] = useState( "en" )

	return <LanguageContext.Provider value={ [ lang, setLang ] }>
		<Header />
		<main>
			<button onClick={ () => setLang( "en" ) }>English</button>
			<button onClick={ () => setLang( "uz" ) }>O'zbekcha</button>
		</main>
		<Footer />
	</LanguageContext.Provider>
}
