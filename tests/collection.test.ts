import {expect,it} from 'vitest';
import {editors} from '../apps/dadesk/collection.json';
it('keeps each editor and sample distinct',()=>{
  expect(new Set(editors.map(e=>e.documentId)).size).toEqual(editors.length);
  expect(editors.map(e=>e.id)).toEqual(['daslides','dadocs','dasheets']);
});
