import React, { useState, useEffect } from 'react'; // 1. useEffect'i içeri al
import axios from 'axios';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // --- BURAYA DİKKAT: Sayfa her yüklendiğinde bir kez çalışır ---
  useEffect(() => {
    const savedToken = localStorage.getItem('token'); // Tarayıcı hafızasına bak
    if (savedToken) {
      // Eğer hafızada token varsa, kullanıcıyı otomatik içeri al
      setIsLoggedIn(true);
    }
  }, []); // [] demek: "Bunu sadece sayfa ilk açıldığında yap" demek.

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3002/api/login', { username, password });
      
      if (res.data.success) {
        localStorage.setItem('token', res.data.token); // Hafızaya kaydet
        setIsLoggedIn(true);
      }
    } catch (err) {
      alert("Giriş başarısız! Bilgileri kontrol et.");
    }
  };

  // Çıkış yapınca hafızayı silmeyi de unutmayalım
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Sisteme Başarıyla Giriş Yaptınız! 🎉</h1>
        <button onClick={handleLogout}>Çıkış Yap</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '50px' }}>
      <h2>Pro Giriş Paneli</h2>
      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Kullanıcı Adı" onChange={e => setUsername(e.target.value)} />
        <br /><br />
        <input type="password" placeholder="Şifre" onChange={e => setPassword(e.target.value)} />
        <br /><br />
        <button type="submit">Giriş Yap</button>
      </form>
    </div>
  );
}

export default App;