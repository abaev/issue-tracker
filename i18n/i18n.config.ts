export default defineI18nConfig(() => ({
  legacy: false,

  pluralRules: {
    ru(choice: number) {
      const n = Math.abs(choice)
      const mod10 = n % 10
      const mod100 = n % 100

      if (n === 0) return 0

      if (mod10 === 1 && mod100 !== 11) return 1

      if (
        mod10 >= 2 &&
        mod10 <= 4 &&
        (mod100 < 12 || mod100 > 14)
      ) return 2

      return 3
    },
  },
}))