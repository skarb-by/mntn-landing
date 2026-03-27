import Header from './components/Header'
import Hero from './components/Hero'
import Section from './components/Section'
import Socials from './components/Socials'
import ProgressNav from './components/ProgressNav'

import img1 from './assets/images/01.jpg'
import img2 from './assets/images/02.jpg'
import img3 from './assets/images/03.jpg'

export default function App() {
	return (
		<>
			<Header />
			<Socials />
			<ProgressNav />

			<Hero />

			<Section number='01' title='Get Started' text='...' img={img1} />
			<Section
				number='02'
				title='Hiking Essentials'
				text='...'
				img={img2}
				reverse
			/>
			<Section number='03' title='Where You Go' text='...' img={img3} />
		</>
	)
}
