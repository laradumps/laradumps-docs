$html = '<select><option>Choice 1</option><option>Choice 3</option></select>';

ds($html)->contains('Choice 3')->label('Should contain');
ds($html)->contains('Choice 29')->label('Should not contain');
