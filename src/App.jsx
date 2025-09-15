import "./App.css"
import { useState, useEffect } from "react"
import { useNavigate, Routes, Route } from "react-router"

export default function App() {

	return (
		<Routes>
			<Route path="/" element={<Login /> } />
			<Route path="/welcome" element={ <h1>Welcome!</h1> } />
		</Routes>
	)
}

function Login() {

	const [ username, setUsername ] = useState()
	const [ wrongUsername, setWrongUsername ] = useState( false )

	const [ password, setPassword ] = useState()
	const [ wrongPassword, setWrongPassword ] = useState( false )

	const [ isCompleted, setIsCompleted ] = useState( false )

	const navigate = useNavigate()

	useEffect( () => {

		if ( isCompleted ) {

			navigate( "/welcome" )
		}

	}, [ isCompleted ] )

	return (
		<div className="box">
			<input
				type="username"
				onKeyUp={ e => {

					setUsername( e.target.value )

					if ( e.code === "Enter" ) {

						if ( username === "ali" && password === "ali123" ) {

							setIsCompleted( true )
							setWrongUsername( false )
							setWrongPassword( false )
						}
						else {

							if ( username !== "ali" ) {

								setWrongUsername( true )
							}

							if ( password !== "ali123" ) {

								setWrongPassword( true )
							}
						}
					}
				} }
			/>
			{ wrongUsername && <p>Wrong username</p> }
			<input
				type="password"
				onKeyUp={ e => {

					setPassword( e.target.value )

					if ( e.code === "Enter" ) {

						if ( username === "ali" && password === "ali123" ) {

							setIsCompleted( true )
							setWrongUsername( false )
							setWrongPassword( false )
						}
						else {

							if ( username !== "ali" ) {

								setWrongUsername( true )
							}

							if ( password !== "ali123" ) {

								setWrongPassword( true )
							}
						}
					}
				} }
			/>
			{ wrongPassword && <p>Wrong password</p> }
		</div>
	)
}
