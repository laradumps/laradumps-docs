$json = '{"name":"Mariana","country":"Brazil"}';

ds($json)->contains('brazil', caseSensitive: true); // no match
ds($json)->contains('Maria', wholeWord: true);      // no match
