import express from 'express'
import routes from './routes.js'
import handlebars from 'express-handlebars'
import initDatabase from './config/dbConfig.js';
import cookieParser from 'cookie-parser';
import { auth } from './middlewere/guards.js';

const app = express();

initDatabase(); //стартиране на базата данни

app.use(express.static('src/public'));

app.use(cookieParser());

app.use(express.urlencoded());

app.use(auth);

app.engine('hbs', handlebars.engine({
    extname: 'hbs',
    runtimeOptions: {
        allowProtoMethodsByDefault: true,
        allowProtoPropertiesByDefault: true
    }
}));

app.set('view engine', 'hbs');

app.set('views', 'src/views');


app.use(routes);

app.listen(3000, () => console.log('Server is listening on http://localhost:3000') )