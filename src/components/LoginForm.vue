<template>
  <div>
    <input id="username" v-model="username" placeholder="Username" />
    <input id="password" v-model="password" type="password" placeholder="Password" />
    <button id="login" @click="login">Login</button>

    <p id="login-message" v-if="message">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { username: '', password: '', message: '' };
  },
  methods: {
    login() {
      if (this.username === 'michael' && this.password === '1234') {
        this.message = 'Login Successful';
      } else {
        this.message = 'Invalid Credentials';
      }
    },
  },
};
</script>
