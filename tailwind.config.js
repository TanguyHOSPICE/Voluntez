const withMT = require('@material-tailwind/react/utils/withMT');

module.exports = withMT({
	content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
	theme: {
		fontFamily: {
			poppins: ['poppins', 'sans-serif'],

			Italiana: ['Italiana', 'sans-serif'],
		},

		extend: {
			colors: {
				// Configure your color palette here
				Vyellow: {
					400: '#ffd60a',
					700: '#ffc300',
				},
				Vblue: {
					400: '#003566',
					700: '#001d3d',
				},
				Vblack: {
					900: '#000814',
				},
			},
		},
	},

	plugins: [],
});
