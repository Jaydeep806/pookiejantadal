import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Election from '../components/Election';
import Eligibility from '../components/Eligibility';
import Philosophy from '../components/Philosophy';
import Issues from '../components/Issues';
import States from '../components/States';
import Wings from '../components/Wings';
import Chapters from '../components/Chapters';
import Membership from '../components/Membership';
import Feed from '../components/Feed';
import Footer from '../components/Footer';
import Identity from '../components/Identity';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* <Election /> */}
        <Eligibility />
        <Philosophy />
        <Issues />
        <States />
        <Wings />
        {/* <Chapters /> */}
        <Membership />
        {/* <Feed /> */}
        <Identity />
      </main>
      <Footer />
    </>
  );
}
