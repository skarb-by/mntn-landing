// components/Hero.jsx
import React, { useEffect } from 'react'
import bg from '../assets/images/HG.png'
import mg from '../assets/images/MG.jpg'
import fg from '../assets/images/VG.jpg'

export default function Hero() {
	useEffect(() => {
		const handleScroll = () => {
			const scroll = window.scrollY

			document.querySelector('.bg').style.transform =
				`translateY(${scroll * 0.2}px)`

			document.querySelector('.mg').style.transform =
				`translateY(${scroll * 0.4}px)`

			document.querySelector('.fg').style.transform =
				`translateY(${scroll * 0.6}px)`
		}

		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<section className='hero'>
			<img src={bg} className='layer bg' />
			<img src={mg} className='layer mg' />
			<img src={fg} className='layer fg' />

			<div className='overlay'></div>

			<div className='hero-content'>
				<span className='subtitle'>— A Hiking Guide</span>
				<h1>
					Be Prepared For <br /> The Mountains <br /> And Beyond!
				</h1>

				<div className='scroll'>
					<span>scroll down</span>
				</div>
			</div>
		</section>
	)
}
