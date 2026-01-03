<template>
    <div class="my-tag">
        <!-- 全局标签获得焦点 -->
        <!-- <input v-focus type="text" class="input" placeholder="tag" ref="inp" v-if="isEdit" @blur="isEdit = false"> -->
         <!-- $nextTick方法获得焦点 -->
        <input type="text" class="input" placeholder="tag" ref="inp" v-if="isEdit" @blur="isEdit = false" :value="value" @keyup.enter="handleEnter">
        <div class="text" v-else @dblclick="handleClick">{{value}}</div>
    </div>
</template>

<script>
export default {
    props:{
        value: String
    },
    data(){
        return {
            isEdit: false,
        }
    },
    methods:{
        handleClick(){
            this.isEdit = true
            this.$nextTick(() => {
                this.$refs.inp.focus()
            }) 
        },
        handleEnter(e){
            if (!e.target.value.trim()) {
                return
            }
            // console.log(e.target.value);
            this.$emit('input', e.target.value)
            this.isEdit = false
        }
    }
}
</script>
<style lang="less" scoped>
.my-tag {
    cursor: pointer;

    .input {
        appearance: none;
        outline: none;
        border: 1px solid #ccc;
        width: 100px;
        height: 40px;
        box-sizing: border-box;
        padding: 10px;
        color: #666;

        &::placeholder {
            color: #666;
        }
    }
}
</style>