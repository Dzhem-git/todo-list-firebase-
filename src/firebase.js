import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
	apiKey: 'AIzaSyApQvwhcVrx2hQBh6aUBCqbpyX6bzhPqWc',
	authDomain: 'todo-list-4c6b3.firebaseapp.com',
	projectId: 'todo-list-4c6b3',
	storageBucket: 'todo-list-4c6b3.firebasestorage.app',
	messagingSenderId: '224997353954',
	appId: '1:224997353954:web:41df1edfe641a9aca331bb',
	databaseURL:
		'https://todo-list-4c6b3-default-rtdb.europe-west1.firebasedatabase.app/',
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
