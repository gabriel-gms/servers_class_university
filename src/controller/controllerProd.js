export default {
    async raiz(req, res) {
       return res.send('Raiz');
    },
    async produtos(req, res) {
        return res.send('Produtos');
    }
}