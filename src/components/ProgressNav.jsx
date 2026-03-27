// components/ProgressNav.jsx
import React, { useEffect, useState } from 'react'

export default function ProgressNav() {
	const [active, setActive] = useState(0)

	useEffect(() => {
		const sections = document.querySelectorAll('section')

		const handler = () => {
			let index = 0
			sections.forEach((sec, i) => {
				if (window.scrollY >= sec.offsetTop - 200) {
					index = i
				}
			})
			setActive(index)
		}

		window.addEventListener('scroll', handler)
		return () => window.removeEventListener('scroll', handler)
	}, [])

	return (
		<div className='progress-nav'>
			{['Start', '01', '02', '03'].map((item, i) => (
				<div key={i} className={active === i ? 'active' : ''}>
					{item}
				</div>
			))}
		</div>
	)
}
