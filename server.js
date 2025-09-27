/**
* Import required modules
*/
const http = require('http')
const app = require('./app')
const { debug } = require('console')

/**
 * Define helper functions
*/

// Set the port to a named pipe | number | false if not any of them
const normalizePort = value => {
    const port = parseInt(value, 10) 
    if(isNaN(port)){
        return value 
    }
    if(port >= 0){
        return port 
    }
    return false
}

// Event listener for HTTP server 'error' event
const onError = error =>{

    const bind = 
        typeof port === 'string'
        ? 'pipe ' + port
        : 'port: ' + port

    if (error.sysCall !== 'listen'){
        throw error // If the error happed not during the listenning system call
    }

    switch(error.code){
        case 'EACCES':
            console.log(bind, ' requires elevated privileges')
            process.exit(1)
            break;
        case 'EADDRINUSE':
            console.log(bind, ' is already in use')
            process.exit(1)
            break
        default:
            throw error
    }
}

// Event listener for HTTP server 'listening' event
const onListening = ()=>{
    const address = server.address();
    const bind = 
        typeof address === 'string'
        ? 'pipe ' + address
        : 'port: ' + address.port
}

/**
 * Define Gloable Constants
*/
const port = normalizePort(process.env.PORT || '3000')
const server = http.createServer(app)

/**
 * Main Code
*/

server.listen(port)

// Add Event listeners
server.on('error', onError)
server.on('listening', onListening)