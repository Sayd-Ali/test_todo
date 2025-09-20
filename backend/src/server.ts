import { initApp } from './app';
import { PORT } from './types/config';

initApp()
    .then((app) => {
        app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error('❌ DB connection error:', err);
        process.exit(1);
    });
