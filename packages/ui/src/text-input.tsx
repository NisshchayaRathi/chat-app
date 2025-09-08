interface PropType {
    placeholders: string
    size: 'small' | 'big'
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function TextInput({
    placeholders,
    size,
    onChange,
}: PropType){
    return <input onChange={onChange} placeholder={placeholders} style={{
        padding: size==='big'?20:10,
        margin: size==='big'?20:10,
        borderColor: 'gray',
        borderWidth: 1,
    }} type="text"/>
}