// components/Section.jsx
import React, { useRef, useEffect } from 'react'

export default function Section({ number, title, text, img, reverse }) {
	const ref = useRef()

	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) {
				ref.current.classList.add('visible')
			}
		})

		obs.observe(ref.current)
	}, [])

	return (
		<section ref={ref} className={`section ${reverse ? 'reverse' : ''}`}>
			<div className='content'>
				<span className='big-number'>{number}</span>

				<div className='text'>
					<span className='subtitle'>— Hiking Guide</span>
					<h2>{title}</h2>
					<p>{text}</p>
					<span className='read'>read more →</span>
				</div>
			</div>

			<div className='image'>
				<img src={img} />
			</div>
		</section>
	)
}
