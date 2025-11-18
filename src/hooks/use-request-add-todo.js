import { useState } from 'react';
import { db } from '../firebase';
import { ref, push } from 'firebase/database';

export const useRequestAddTodo = () => {
	const [isCreating, setIsCreating] = useState(false);

	const requestAddTodo = (title) => {
		console.log('Adding todo with title:', title);
		setIsCreating(true);

		const todosDbReef = ref(db, 'todos');

		push(todosDbReef, {
			title,
			completed: false,
		});

		setIsCreating(false);
	};

	return { requestAddTodo, isCreating };
};
