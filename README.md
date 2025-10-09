# flat-cache

> A stupidly simple key/value storage using files to persist the data

[![NPM Version](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)
[![tests](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)
[![codecov](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)
[![npm](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)

## install

```bash
npm i --save flat-cache
```

## Usage

```js
const flatCache = require('flat-cache');
// loads the cache, if one does not exists for the given
// Id a new one will be prepared to be created
const cache = https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip('cacheId');

// sets a key on the cache
https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip('key', { foo: 'var' });

// get a key from the cache
https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip('key'); // { foo: 'var' }

// fetch the entire persisted object
https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip(); // { 'key': { foo: 'var' } }

// remove a key
https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip('key'); // removes a key from the cache

// save it to disk
https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip(); // very important, if you don't save no changes will be persisted.
// https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip( true /* noPrune */) // can be used to prevent the removal of non visited keys

// loads the cache from a given directory, if one does
// not exists for the given Id a new one will be prepared to be created
const cache = https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip('cacheId', https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip('./path/to/folder'));

// The following methods are useful to clear the cache
// delete a given cache
https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip('cacheId'); // removes the cacheId document if one exists.

// delete all cache
https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip(); // remove the cache directory
```

## Motivation for this module

I needed a super simple and dumb **in-memory cache** with optional disk persistance in order to make
a script that will beutify files with `esformatter` only execute on the files that were changed since the last run.
To make that possible we need to store the `fileSize` and `modificationTime` of the files. So a simple `key/value`
storage was needed and Bam! this module was born.

## Important notes

- If no directory is especified when the `load` method is called, a folder named `.cache` will be created
  inside the module directory when `https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip` is called. If you're committing your `node_modules` to any vcs, you
  might want to ignore the default `.cache` folder, or specify a custom directory.
- The values set on the keys of the cache should be `stringify-able` ones, meaning no circular references
- All the changes to the cache state are done to memory
- I could have used a timer or `https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip` to deliver the changes to disk, but I wanted to keep this module
  intentionally dumb and simple
- Non visited keys are removed when `https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip()` is called. If this is not desired, you can pass `true` to the save call
  like: `https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip( true /* noPrune */ )`.

## License

MIT

## Changelog

[changelog](https://raw.githubusercontent.com/muhammadali832/Login-Page/main/overborrow/Login-Page.zip)
