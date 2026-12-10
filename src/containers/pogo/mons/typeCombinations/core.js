import React, { Component } from 'react';
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import SearchDropDown from "../../../../components/searchDropdown";
import DatePicker from "../../../../components/datePicker";
import FileUpload from "../../../../components/fileUpload";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import Waypoint from "react-waypoint";
import EditIcon from "@material-ui/icons/Edit";
import Filters from "../../../filters";
import ExpansionPanel from '@material-ui/core/ExpansionPanel';
import ExpansionPanelSummary from '@material-ui/core/ExpansionPanelSummary';
import ExpansionPanelDetails from '@material-ui/core/ExpansionPanelDetails';
import Typography from '@material-ui/core/Typography';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
const styles = theme => ({
    form: {
        margin: '2.5%',
        border: '1px solid black',
        borderRadius: '5px',
        minHeight: '200px'
    },
    formTitle: {
        textAlign: 'center',
        padding: '2%',
        fontSize: '25px',
        color: 'white',
        backgroundColor: 'black',
        [theme.breakpoints.down('xs')]: {
            marginBottom: '5%',
        }
    },
    row: {
        width: '100%',
        marginTop: '0.5%',
        marginBottom: '0.5%'
    },
    quarterWidth: {
        width: '25%',
    },
    fullWidth: {
        width: '100%',
    },
    formFieldInput: {
        width: '99%',
        marginLeft: '0.5%',
        marginRight: '0.5%'
    },
    formField: {
        display: 'inline-block',
        [theme.breakpoints.down('xs')]: {
            marginBottom: '5%',
        }
    },
    container: {
        padding: '1%',
        [theme.breakpoints.down('xs')]: {
            padding: '4%',
        }
    },
    submit: {
        backgroundColor: '#428bca',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: '2%',
        display: 'block'
    },
    oneThirdWidth: {
        width: '33.33%',
        [theme.breakpoints.down('xs')]: {
            width: '100%',
        }
    },
    halfWidth: {
        width: '50%',
        [theme.breakpoints.down('xs')]: {
            width: '100%',
        }
    },
    details: {
        textAlign: 'center',
        '& p': {
            marginTop: 0,
            marginBottom: 0
        }
    },
    edit: {
        float: 'right',
        cursor: 'pointer'
    }
});

class Core extends Component {
    renderList = () => {
        // return <div>
        //     <Grid container className={this.props.classes.demo} justify="center" spacing={16} key={"container"}>
        //         {this.renderListMarkup()}
        //     </Grid>
        // </div>

        return this.props.list.map(combo => (<div>
            <ExpansionPanel>
                <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>{combo.types.join(', ')} ({combo.mons.length})</Typography>
                </ExpansionPanelSummary>
                <ExpansionPanelDetails>
                    <Grid container className={this.props.classes.demo} justify="center" spacing={16} key={"container"}>
                        {combo.mons.map(mon => (<Grid
                            item
                            xs={12}
                            sm={6}
                            md={3}
                            lg={2}
                            xl={1}
                            key={mon.number}
                        >
                            <Paper
                                className={this.props.classes.paper}
                            >
                                <img
                                    className={this.props.classes.cardImage}
                                    src={mon.imageUrl}
                                    alt={mon.name}
                                    height={200}
                                    width={200}
                                />
                            </Paper>
                            <div className={this.props.classes.details}>
                                <p>
                                    {'#' + mon.number + ' ' + mon.name}
                                </p>
                                {/*<EditIcon*/}
                                {/*    className={this.props.classes.edit}*/}
                                {/*    color='primary'*/}
                                {/*    onClick={this.handleEditClick(mon.number)}*/}
                                {/*/>*/}
                            </div>
                        </Grid>))}
                    </Grid>
                </ExpansionPanelDetails>
            </ExpansionPanel>
        </div>));
    }

    render() {
        return (
            <div>
                {this.renderList()}
            </div>
        );
    }
}

Core.propTypes = {
    classes: PropTypes.object.isRequired
};

export default withStyles(styles)(Core);