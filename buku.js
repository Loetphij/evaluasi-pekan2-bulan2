export let dataBuku = []
let id = 1

export function tambahBuku(judul, penulis, tahun){
    let buku = { 
        id: id++,
        judul: judul,
        penulis: penulis,
        tahun: tahun,
        tersedia: true
    } 
    dataBuku.push(buku)
    console.log(`Buku ${buku.judul} telah ditambahkan.`)
}


export function lihatBuku(){
    console.table(dataBuku)
}

export function updateBuku(id, dataBaru) {
    let i = dataBuku.findIndex (b => b.id === id)
    if (i === -1){
        console.log ("Buku tidak ditemukan")
    return
    } 

    dataBuku[i] = {...dataBuku[i],...dataBaru}
    console.log(`Status buku dengan id ${id} telah diupdate.`)
}

export function hapusBuku(id) {
    let i = dataBuku.findIndex (b => b.id === id)
    if (i === -1){
        console.log ("Buku tidak ditemukan")
    return
    } 
    dataBuku.splice(i, 1)
    console.log(`Buku dengan id ${id} telah dihapus.`)
}
