let posts = [
	{title: 'Post One', body: 'This is post one'},
	{title: 'Post Two', body: 'This is post two'}
]

function getPosts() {
	setTimeout(() => {
		let output = ''
		posts.forEach(el => {
			output += `<li>${el.title},  ${el.body}</li>`
		})
		document.body.innerHTML = `<ul>${output}</ul>`
	}, 1000)
}

function addPost(post) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			posts = [...posts, post]

			let err = false
			if (!err) return resolve()
			reject('There is something wrong')

		}, 2000)
	})
}

/* 
// one time
	addPost({title: 'Post Three', body: 'This is post three'})
		.then(getPosts)
		.catch(err => console.warn(`add post func failure： \n ${err}`))
//*/

///*
// several times
	addPost({title: 'Post Three', body: 'This is post three'})
		.then(() => addPost({title: 'Post Four', body: 'This is post four'}))
		.then(() => addPost({title: 'Post Five', body: 'This is post five'}))
		.then(getPosts)
		.catch(err => console.warn(`add post func failure： \n ${err}`))
//*/