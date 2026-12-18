import { describe, expect, test } from 'vitest'

import { localesEN } from './localesEN'
import { localesEL } from './localesEL'

function keyPaths(value, prefix = '') {
  return Object.entries(value).flatMap(([key, entry]) => {
    const path = prefix ? `${prefix}.${key}` : key

    return entry && typeof entry === 'object' ? keyPaths(entry, path) : [path]
  })
}

describe('locales', () => {
  test('English and Greek trees share identical key paths', () => {
    expect(keyPaths(localesEL).sort()).toEqual(keyPaths(localesEN).sort())
  })
})
