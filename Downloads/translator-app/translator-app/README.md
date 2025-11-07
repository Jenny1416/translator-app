# Traductor ES ⇄ EN (React + Express + MySQL)

## Requisitos
- Node.js 20+
- XAMPP con MySQL activo (Apache es opcional)
- VS Code

## 1) Base de datos (XAMPP / phpMyAdmin)
1. Inicia **MySQL** en XAMPP.
2. Abre **phpMyAdmin** y ejecuta `backend/schema.sql` (o copia su contenido) para crear `translator_db` y la tabla `words` con datos de ejemplo.

## 2) Backend
```bash
cd backend
cp .env.example .env   # ajusta credenciales si hace falta
npm install
npm run dev            # http://localhost:5000
```

## 3) Frontend
```bash
cd ../frontend
npm install
npm run dev            # http://localhost:5173
```

## 4) Probar
- Frontend en `http://localhost:5173`
- CRUD de palabras y traductor rápido.
- API: 
  - `GET    /api/words?q=per`
  - `POST   /api/words` {spanish, english}
  - `PUT    /api/words/:id`
  - `DELETE /api/words/:id`
  - `GET    /api/translate?text=hola&from=es` (from=es|en|auto)
