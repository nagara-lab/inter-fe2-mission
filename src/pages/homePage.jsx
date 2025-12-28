import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import NavBar from '../components/organisms/navBar';
import Hero from '../components/molecules/hero';
import Movie from '../components/molecules/movie';
import Footer from '../components/organisms/footer';
import '/src/stylesberanda.css';

const HomePage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem('isAuthenticated') !== 'true') {
            navigate('/'); 
        }
    }, [navigate]);

    return (
        <>
            <NavBar />
            <main>
                <Hero />
                <Movie />
            </main>
            <Footer />
        </>
    );
}

export default HomePage;