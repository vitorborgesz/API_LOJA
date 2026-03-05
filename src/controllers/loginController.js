import User from '../models/UserModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Procura o usuário pelo email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).send({ message: 'Usuário não encontrado' });
    }

    // Compara a senha com o hash no banco
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).send({ message: 'Senha incorreta' });
    }

    // Cria o token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.TOKEN_KEY,
      { expiresIn: '1h' } // expira em 1 hora
    );

    // Salva o token no banco (opcional)
    user.token = token;
    await user.save();

    return res.status(200).send({
      message: 'Login realizado com sucesso',
      token,
    });

  } catch (error) {
    return res.status(500).send({ message: 'Erro no login', error: error.message });
  }
};

export default { login };