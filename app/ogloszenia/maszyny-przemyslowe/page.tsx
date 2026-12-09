import OgloszeniaPage, { generateMetadata as baseMetadata } from "../page"

type Props = Parameters<typeof OgloszeniaPage>[0]

// Staly adres kategorii: wstrzykujemy kategorie do parametrow i oznaczamy strone jako docelowa (bez przekierowania)
const withCategory = (props: Props): Props => ({
  searchParams: props.searchParams.then((sp) => ({ ...sp, kategoria: "maszyna_przemyslowa", _fixed: "1" })),
})

export function generateMetadata(props: Props) {
  return baseMetadata(withCategory(props))
}

export default function Page(props: Props) {
  return OgloszeniaPage(withCategory(props))
}
