const textDisplay = document.getElementById('textDisplay') as HTMLHeadingElement
const button = document.getElementById('messageBtn') as HTMLButtonElement;

const message: string[] = [
	'\"The secret of getting ahead is getting started.\" - Mark Twain',
	'\"Don\'t watch the clock; do what it does. Keep going.\" - Sam Levenson',
	'\"Whether you think you can or think you can\'t, you\'re right.\" - Henry Ford',
	'\"The only way to do great work is to love what you do.\" - Steve Jobs',
	'\"Believe you can and you\'re halfway there.\" - Theodore Roosevelt',
	'\"The future belongs to those who believe in the beauty of their dreams.\" - Eleanor Roosevelt',
	'\"The only limit to our realization of tomorrow will be our doubts of today.\" - Franklin D. Roosevelt',
	'\"The best way to predict the future is to create it.\" - Peter Drucker',
	'\"Success is not final, failure is not fatal: It is the courage to continue that counts.\" - Winston Churchill',
	'\"The only person you are destined to become is the person you decide to be.\" - Ralph Waldo Emerson',
	'\"The only way to achieve the impossible is to believe it is possible.\" - Charles Kingsleigh',
	'\"The only thing standing between you and your dream is the will to try and the belief that it is actually possible.\" - Joel Brown',
	'\"The only thing we have to fear is fear itself.\" - Franklin D. Roosevelt',
];

const messageCache: string[] = [];
const getRandomMessage: () => string = () => {
	if(messageCache.length === 0) {
		messageCache.push(...message);
	}
	let randomIndex = Math.floor(Math.random() * messageCache.length);
	let messageSplice = messageCache.splice(randomIndex, 1)[0];
	return messageSplice as string;
}

button.addEventListener('click', () => {
    console.log('Button clicked!');
    textDisplay.innerText = getRandomMessage();
});