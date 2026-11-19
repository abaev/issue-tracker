// Безопасная проверка что объект содержит свойство
export function objectHasOwnProperty<K extends PropertyKey>(
  value: object,
  key: K
): value is Record<K, unknown> {
  return Object.prototype.hasOwnProperty.call(value, key);
}
