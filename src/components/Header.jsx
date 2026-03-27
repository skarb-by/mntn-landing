// components/Header.jsx
import React from 'react'

export default function Header() {
	return (
		<header className='header'>
			<div className='logo'>MNTN</div>

			<nav>
				<a href='#01'>Equipment</a>
				<a href='#02'>About us</a>
				<a href='#03'>Blog</a>
			</nav>

			<div className='account'>Account</div>
		</header>
	)
}
