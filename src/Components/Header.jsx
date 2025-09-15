import * as T from "../T"
import { useContext } from "react"
import { LanguageContext } from "../Contexts/LanguageContext"

export default function() {

	const [ lang ] = useContext( LanguageContext )

	return <header>{ T[ lang ].welcome }</header>
}
