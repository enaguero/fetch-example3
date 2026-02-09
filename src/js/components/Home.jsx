import React, { useState, useEffect } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

	const [username, setUserName] = useState("enaguerotest")
	const [tasks, setTasks] = useState([])

	useEffect(() => {

		const requestOptions = {
			method: "GET",
			redirect: "follow"
		};

		fetch(`https://playground.4geeks.com/todo/users/${username}`, requestOptions)
			.then((response) => response.json())
			.then((result) => {
				console.log(result.name)

				setTasks(result.todos)
			})
			.catch((error) => console.error(error));

	}, [])

	return (
		<div className="text-center">


			<h1 className="text-center mt-5">Hello Rigo!</h1>
			<p>
				<img src={rigoImage} />
			</p>
			<a href="#" className="btn btn-success">
				If you see this green button... bootstrap is working...
			</a>
			
			<p>
				Made by{" "}
				<a href="http://www.4geeksacademy.com">4Geeks Academy</a>, with
				love!
			</p>
		</div>
	);
};

export default Home;