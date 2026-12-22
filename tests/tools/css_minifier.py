#!python3

import os
import requests
import urllib3


if __name__ == '__main__':
    urllib3.disable_warnings()

    stylesheet_directory = '/src/assets/css'

    for filename in os.listdir(stylesheet_directory):
        if os.path.isdir(filename):
            continue
        if not filename.endswith('.css'):
            continue
        if filename.endswith('.min.css'):
            continue

        stylesheet_input_file = os.path.join(stylesheet_directory, filename)
        stylesheet_output_file = os.path.join(
            stylesheet_directory,
            filename.replace('.css', '.min.css'))

        print(f'Minifying {stylesheet_input_file} to {stylesheet_output_file}...')

        with open(stylesheet_input_file, 'r') as input_file, \
                open(f'{stylesheet_output_file}', 'w', newline='\n') as output_file:
            r = requests.post('https://www.toptal.com/developers/cssminifier/api/raw',
                                data={'input': input_file.read()},
                        headers={'Content-Type': 'application/x-www-form-urlencoded'},
                        verify=False)

            output_file.write(r.text)
            output_file.write('\n')
