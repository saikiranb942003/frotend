import React, { useState } from 'react';
import {useTranslation} from '../../node_modules/react-i18next'; 

const Home = () => {
    const {t, i18n } = useTranslation(); 



  return (
   
    <div style={{ paddingTop: '80px' }}> 
    <h1>{t('welcome')}</h1> 

     <button onClick={() => i18n.changeLanguage('en')} >English</button>
     <button onClick={() => i18n.changeLanguage('hi')} >Hindi</button>
    
      <p>{t('username')}:Kiran</p> 
      <p>{t('email')}: kiran@example.com</p>
    
     <h1>{t('You are in Home Page')}</h1>
    </div>
  );
}

export default Home
