import Order from '../models/OrderModel';

const get = async (req, res) => {
    try {
        const id = req.params.id ? req.params.id.toString().replace(/\D/g, '') : null;

        if (!id) {
            const response = await Order.findAll({
                order: [['id', 'asc']],
            });
            return res.status(200).send({
                type: 'success',
                message: 'Registros carregados com sucesso',
                data: response,
            });
        }

        const response = await Order.findOne({ where: { id } });

        if (!response) {
            return res.status(200).send({
                type: 'error',
                message: `Nenhum registro com id ${id}`,
                data: [],
            });
        }

        return res.status(200).send({
            type: 'success',
            message: 'Registro carregado com sucesso',
            data: response,
        });
    } catch (error) {
        return res.status(200).send({
            type: 'error',
            message: 'Ops! Ocorreu um erro',
            error: error.message,
        });
    }
};

const create = async (dados, res) => {
    const { status, total, total_discount, id_user_customer, id_user_deliver, id_address, id_payment, id_cupom } = dados;

    const response = await Order.create({
        status: status || 'pending',
        total: total || 0,
        total_discount: total_discount || 0,
        id_user_customer,
        id_user_deliver: id_user_deliver || null,
        id_address: id_address || null,
        id_payment,
        id_cupom: id_cupom || null,
        created_at: new Date(),
        updated_at: new Date(),
    });

    return res.status(200).send({
        type: 'success',
        message: 'Pedido criado com sucesso',
        data: response,
    });
};

const update = async (id, dados, res) => {
    const response = await Order.findOne({ where: { id } });

    if (!response) {
        return res.status(200).send({
            type: 'error',
            message: `Nenhum registro com id ${id} para atualizar`,
            data: [],
        });
    }

    Object.keys(dados).forEach((field) => response[field] = dados[field]);

    await response.save();
    return res.status(200).send({
        type: 'success',
        message: `Registro id ${id} atualizado com sucesso`,
        data: response,
    });
};

const persist = async (req, res) => {
    try {
        const id = req.params.id ? req.params.id.toString().replace(/\D/g, '') : null;

        if (!id) {
            return await create(req.body, res);
        }

        return await update(id, req.body, res);
    } catch (error) {
        return res.status(200).send({
            type: 'error',
            message: 'Ops! Ocorreu um erro',
            error,
        });
    }
};

const destroy = async (req, res) => {
    try {
        const id = req.body.id ? req.body.id.toString().replace(/\D/g, '') : null;
        if (!id) {
            return res.status(200).send({
                type: 'error',
                message: 'Informe um id para deletar o registro',
                data: [],
            });
        }

        const response = await Order.findOne({ where: { id } });

        if (!response) {
            return res.status(200).send({
                type: 'error',
                message: `Nenhum registro com id ${id} para deletar`,
                data: [],
            });
        }

        await response.destroy();
        return res.status(200).send({
            type: 'success',
            message: `Registro id ${id} deletado com sucesso`,
            data: [],
        });
    } catch (error) {
        return res.status(200).send({
            type: 'error',
            message: 'Ops! Ocorreu um erro',
            error: error.message,
        });
    }
};

export default {
    get,
    persist,
    destroy,
};
