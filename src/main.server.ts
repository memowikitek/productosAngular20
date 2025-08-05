import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = () => bootstrapApplication(App, config);

if (process.env['HOSTNAME'] === 'localhost:4200') {
    /** SOLO PARA DESARROLLO **************************************************************************/
    process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0'; // ❗️Ignora errores de certificados
    /**************************************************************************************************/
}

export default bootstrap;
