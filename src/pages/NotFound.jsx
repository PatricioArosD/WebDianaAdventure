// src/pages/NotFound.jsx
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';

const NotFound = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="container text-center d-flex flex-column justify-content-center align-items-center py-5" style={{ minHeight: '70vh' }}>
      <h1 className="font-heading fw-bold text-nature-green mb-3">{t.notFound.title}</h1>
      <p className="text-secondary font-body mb-4" style={{ maxWidth: '520px' }}>{t.notFound.text}</p>
      <div className="d-flex flex-wrap justify-content-center gap-3">
        <Link to="/nuestras-actividades" className="btn btn-nature rounded-0">{t.ui.backActivities}</Link>
        <Link to="/" className="btn btn-outline-dark rounded-0 px-4 d-flex align-items-center">{t.contact.successHome}</Link>
      </div>
    </div>
  );
};

export default NotFound;
